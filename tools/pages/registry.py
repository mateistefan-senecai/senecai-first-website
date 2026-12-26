"""Pages written in both languages (tools/pages), whose English and Romanian addresses differ.

key: (English path, Romanian path without /ro). build_ro.py uses this for links, the language
switch, hreflang and sitemap.xml; build_pages.py renders the pages."""
PAGES = {
    "founder": ("matei-stefan", "matei-stefan"),
    "report": ("global-ai-policy-report", "raport-global-politici-ai"),
}
# Substantial pages first published on this date; "updated" is set in each content file.
EN_TO_RO = {en: ro for en, ro in PAGES.values()}
RO_TO_EN = {ro: en for en, ro in PAGES.values()}
