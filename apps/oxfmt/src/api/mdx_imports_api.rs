// JHPATCH: Sorts the imports of JS in MDX, which Prettier formats (sortImports in MDX)
use oxc_allocator::Allocator;
use oxc_ast::ast::Statement;
use oxc_formatter::{Source, SourceType, format_program, parse_for_format};

use crate::core::{
    options::{to_oxc_formatter, validate},
    oxfmtrc::FormatConfig,
};

/// Format `source_text` with its imports sorted, for Prettier to format again.
///
/// Returns `None` to leave it to Prettier as written: without imports, when it does not parse,
/// or for an MDX ESM block (`is_esm`) with a statement Prettier rejects there, so that Prettier keeps the block as-is.
pub fn run(source_text: &str, source_ext: &str, is_esm: bool, config_json: &str) -> Option<String> {
    let source_type = match source_ext {
        "jsx" => SourceType::unambiguous().with_jsx(true),
        "ts" => SourceType::ts(),
        _ => SourceType::tsx(),
    };
    let allocator = Allocator::default();
    let ret = parse_for_format(Source::from_str(source_text, source_type, &allocator));
    if !ret.diagnostics.is_empty() {
        return None;
    }
    let body = &ret.program.body;
    if !body.iter().any(|statement| matches!(statement, Statement::ImportDeclaration(_)))
        || (is_esm && !body.iter().all(is_mdx_esm_statement))
    {
        return None;
    }

    let config: FormatConfig = serde_json::from_str(config_json).ok()?;
    let validated = validate(&config).ok()?;
    let mut options = to_oxc_formatter(&config, validated.core, validated.sort_imports);
    // Collected classes print unsorted without a sorter in the session
    options.sort_tailwindcss = None;
    let code = format_program(&allocator, &ret.program, options).print().ok()?.into_code();
    Some(code.trim_end().to_string())
}

/// Statements Prettier accepts in an MDX ESM block; `export * from` is not one of them.
fn is_mdx_esm_statement(statement: &Statement<'_>) -> bool {
    match statement {
        Statement::ImportDeclaration(_)
        | Statement::ExportDeclaration(_)
        | Statement::ExportNamedDeclaration(_)
        | Statement::ExportFromDeclaration(_)
        | Statement::ExportDefaultDeclaration(_) => true,
        Statement::ExportAllDeclaration(decl) => decl.exported.is_some(),
        _ => false,
    }
}
