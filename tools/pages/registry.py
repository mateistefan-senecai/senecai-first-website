"""Pages written in both languages (tools/pages), whose English and Romanian addresses differ.

key: (English path, Romanian path without /ro). build_ro.py uses this for links, the language
switch, hreflang and sitemap.xml; build_pages.py renders the pages."""
PAGES = {
    "founder": ("matei-stefan", "matei-stefan"),
    "report": ("global-ai-policy-report", "raport-global-politici-ai"),
    "ai-act-service": ("eu-ai-act-compliance", "conformitate-ai-act"),
    "gdpr-service": ("gdpr-compliance", "conformitate-gdpr"),
    "guides": ("guides", "ghiduri"),
    # In the order they are listed on the guides page and on /resources.
    "roles": ("guides/ai-act-provider-vs-deployer", "ghiduri/furnizor-sau-implementator-ai-act"),
    "recruitment": ("guides/ai-in-recruitment-high-risk", "ghiduri/ai-in-recrutare-risc-ridicat"),
    "biometrics": ("guides/ai-act-biometrics-emotion-recognition", "ghiduri/ai-act-biometrie-recunoasterea-emotiilor"),
    "article50": ("guides/ai-act-article-50-transparency", "ghiduri/transparenta-articolul-50-ai-act"),
    "finance": ("guides/ai-act-financial-services", "ghiduri/ai-act-servicii-financiare"),
    "rulebook": ("guides/ai-act-gdpr-nis2-dora-cra", "ghiduri/ai-act-gdpr-nis2-dora-cra"),
}
GUIDES = ["roles", "recruitment", "biometrics", "article50", "finance", "rulebook"]
SERVICES = ["ai-act-service", "gdpr-service"]
EN_TO_RO = {en: ro for en, ro in PAGES.values()}
RO_TO_EN = {ro: en for en, ro in PAGES.values()}
