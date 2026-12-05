# Maintaining the Undertow Website

This guide provides detailed instructions for maintaining and updating the Undertow website (undertow.io).

## Table of Contents

- [Website Structure](#website-structure)
- [Publishing News & Updates](#publishing-news--updates)
- [Updating Documentation Versions](#updating-documentation-versions)
- [Updating Downloads](#updating-downloads)
- [Security Advisories](#security-advisories)
- [Content Guidelines](#content-guidelines)

---

## Website Structure

The Undertow website is built using [Quarkus Roq](https://quarkus.io/extensions/io.quarkiverse.roq/quarkus-roq/), a static site generator.

### Key Directories

```
undertow-io-site/
├── content/                      # AsciiDoc content files
│   ├── blog/                     # News & Updates posts
│   ├── index.asciidoc           # Homepage
│   ├── documentation.asciidoc   # Documentation archive page
│   ├── downloads.asciidoc       # Downloads page
│   ├── security.asciidoc        # Security advisories
│   ├── report-security-issue.asciidoc
│   ├── contributing.asciidoc    # Community page
│   └── get-involved.asciidoc
├── templates/                    # Qute template files
│   ├── layouts/                 # Page layouts
│   │   ├── project.html         # Default layout
│   │   ├── project-home.html    # Homepage layout
│   │   └── project-blog.html    # Blog post layout
│   └── partials/                # Reusable components
│       ├── latest-blog-highlight.html
│       └── commonhaus-footer.html
├── public/                       # Static assets
│   ├── undertow-docs/           # Documentation archives
│   │   ├── latest -> undertow-docs-2.4  # Symlink to current version
│   │   ├── undertow-docs-2.4/
│   │   ├── undertow-docs-2.3/
│   │   └── ...
│   ├── javadoc/                 # Javadoc archives
│   │   ├── latest -> 2.4.x      # Symlink to current version
│   │   ├── 2.4.x/
│   │   ├── 2.3.x/
│   │   └── undertow-ee/
│   │       ├── latest -> 2.0.x  # Symlink to current EE version
│   │       ├── 2.0.x/
│   │       └── 1.0.x/
│   └── images/
└── src/main/resources/web/app/  # Styles and scripts
    ├── main.scss
    └── includes/
```

---

## Publishing News & Updates

Blog posts appear in the `/blog` section and are highlighted on the homepage.

### Creating a New Post

1. **Create a new AsciiDoc file** in `content/blog/`:
   ```
   content/blog/YYYY-MM-DD-your-post-title.asciidoc
   ```

2. **Add frontmatter** at the top of the file:
   ```asciidoc
   ---
   layout: project-blog
   title: Your Post Title
   author: Your Name
   email: <your.email@example.com>
   date: YYYY-MM-DD
   revision: 1.0
   ---
   ```

3. **Write your content** using AsciiDoc syntax:
   ```asciidoc
   This is the introduction paragraph that will appear in the preview.

   == Section Heading

   Your content here with *bold*, _italic_, and `code` formatting.

   [source,java]
   ----
   // Code example
   public class Example {
       // ...
   }
   ----
   ```

4. **Preview locally**:
   ```bash
   mvn quarkus:dev
   # Visit http://localhost:8080/blog
   ```

5. **Commit and push**:
   ```bash
   git add content/blog/YYYY-MM-DD-your-post-title.asciidoc
   git commit -m "Add blog post: Your Post Title"
   git push
   ```

### Post Guidelines

- **Filename format**: `YYYY-MM-DD-short-title.asciidoc` (the date controls sorting)
- **Title**: Clear and concise (appears in navigation and homepage)
- **First paragraph**: Acts as the excerpt/preview on the homepage and blog index
- **Length**: No strict limit, but aim for 500-2000 words for release announcements
- **Code examples**: Use `[source,java]` or appropriate language identifier
- **Links**: Use AsciiDoc link syntax: `https://example.com[Link Text]`

---

## Updating Documentation Versions

When a new Undertow version is released, the documentation and Javadoc need to be updated.

### Adding New Documentation

1. **Generate and add documentation**:
   ```bash
   # Place generated docs in public/undertow-docs/
   # Use Major.Minor format for directory names (e.g., 2.4, not 2.4.0)
   cp -r path/to/undertow-docs-X.Y.Z public/undertow-docs/undertow-docs-X.Y/
   
   # Place Javadoc in public/javadoc/
   cp -r path/to/javadoc public/javadoc/X.Y.x/
   
   # If this is a new Undertow EE release, also add:
   cp -r path/to/ee-javadoc public/javadoc/undertow-ee/X.Y.x/
   ```

2. **Update the GitHub Actions workflow** (`.github/workflows/roq.yml`):
   
   This is **critical** for maintaining stable `/latest/` URLs for search engines and external links.
   
   Edit the "Copy Latest Docs & Javadocs" step to reference the new version:
   
   ```yaml
   - name: Copy Latest Docs & Javadocs (No Symlinks for GitHub Pages)
     run: |
       # Update these paths when releasing a new version
       # Note: Use Major.Minor format for docs (e.g., 2.4, not 2.4.0)
       cp -r target/roq/undertow-docs/undertow-docs-X.Y target/roq/undertow-docs/latest
       cp -r target/roq/javadoc/X.Y.x target/roq/javadoc/latest
       cp -r target/roq/javadoc/undertow-ee/X.Y.x target/roq/javadoc/undertow-ee/latest
   ```
   
   **Note**: We use `cp -r` (copy) instead of symlinks because GitHub Pages doesn't serve symlinks over HTTP. The workflow copies the directories during deployment, keeping `/latest/` URLs working while avoiding "Class too large" build errors.

3. **Update the documentation page** (`content/documentation.asciidoc`):
   
   - Update the "Current Release" section with the new version number
   - Update button links if needed
   - Move the previous current version to the "Previous Versions" table
   - Update the support status column

4. **Update navigation dropdowns** (if version numbering scheme changes):
   
   The navigation uses `/latest/` URLs, so normally no changes are needed. Only update `templates/layouts/project.html` and `project-home.html` if the version naming convention changes (e.g., Undertow 3.0).

5. **Test the changes**:
   ```bash
   mvn quarkus:dev
   # Verify:
   # - Homepage "Get Started" button works
   # - Documentation dropdown links work
   # - /undertow-docs/latest/ redirects correctly
   # - /javadoc/latest/ redirects correctly
   ```

6. **Commit and push**:
   ```bash
   git add public/undertow-docs/ public/javadoc/ content/documentation.asciidoc
   git commit -m "Update documentation for Undertow X.Y.Z release"
   git push
   ```

### Important Notes

- **Always update the symlinks** when adding a new current version
- The `/latest/` URLs are essential for SEO and external linking
- Keep at least 3-4 previous major/minor versions in the archives
- Javadoc archives can be large; consider space when adding new versions

---

## Updating Downloads

When a new release is published, update the downloads page.

### Update Process

1. **Edit `content/downloads.asciidoc`**:
   - Update version numbers in the "Latest Releases" section
   - Update Maven coordinates with new version numbers
   - Update GitHub release links
   - Add new version to the version history table

2. **Verify links work**:
   - Check that Maven Central has the new artifacts
   - Verify GitHub release page exists
   - Test all download links

3. **Commit and push**:
   ```bash
   git add content/downloads.asciidoc
   git commit -m "Update downloads page for X.Y.Z release"
   git push
   ```

---

## Security Advisories

Security advisories are managed on the security page and should be kept up to date.

### Adding a New CVE

1. **Edit `content/security.asciidoc`**

2. **Add to the appropriate year section** (create new year section if needed):
   ```asciidoc
   ==== 20XX CVEs

   [cols="1,3,1,2,2", options="header"]
   |===
   |CVE ID |Description |Severity |Affected Versions |Fixed In

   |https://nvd.nist.gov/vuln/detail/CVE-20XX-XXXXX[CVE-20XX-XXXXX]
   |*Brief Title* +
   Detailed description of the vulnerability.
   |Important/Moderate/Low
   |Undertow ≤ X.Y.Z
   |https://github.com/undertow-io/undertow/releases/tag/X.Y.Z.Final[X.Y.Z.Final]

   |===
   ```

3. **Update "Supported Versions" table** if support status changes

4. **Update "Version Upgrade Recommendations"** with the latest fixed version

5. **Commit and push**:
   ```bash
   git add content/security.asciidoc
   git commit -m "Add CVE-20XX-XXXXX to security advisories"
   git push
   ```

### Severity Guidelines

- **Important**: Remote code execution, authentication bypass, significant data exposure
- **Moderate**: Denial of service, information disclosure, limited impact
- **Low**: Minor issues with limited impact or difficult to exploit

---

## Content Guidelines

### AsciiDoc Formatting

The website uses AsciiDoc markup. Common formatting:

```asciidoc
== Main Heading (Level 2)
=== Subheading (Level 3)
==== Sub-subheading (Level 4)

*bold text*
_italic text_
`code or command`

[source,java]
----
// Code block with syntax highlighting
public class Example {}
----

https://example.com[Link text]

image:path/to/image.png[Alt text]

NOTE: This is a note admonition.
WARNING: This is a warning.
IMPORTANT: This is important.

* Bulleted
* List

. Numbered
. List

[cols="1,2,3", options="header"]
|===
|Column 1 |Column 2 |Column 3

|Cell data
|More data
|Even more

|===
```

### Writing Style

- **Concise**: Get to the point quickly
- **Active voice**: "Undertow provides" not "is provided by Undertow"
- **Present tense**: "Undertow supports HTTP/2" not "will support"
- **Technical but accessible**: Assume Java knowledge, explain Undertow-specific concepts
- **Code examples**: Include them when helpful, keep them focused and minimal

### Links and References

- **Internal links**: Use relative paths: `link:/documentation.html[Documentation]`
- **External links**: Use full URLs: `https://github.com/undertow-io/undertow[GitHub]`
- **API references**: Link to Javadoc when discussing API classes
- **Version-specific**: Use `/latest/` URLs when referring to current documentation

---

## Need Help?

- **Roq Documentation**: https://docs.quarkiverse.io/quarkus-roq/dev/index.html
- **AsciiDoc Syntax**: https://docs.asciidoctor.org/asciidoc/latest/syntax-quick-reference/
- **Undertow Community**: https://wildfly.zulipchat.com/#narrow/stream/174183-undertow

For technical issues with the website, open an issue in the [undertow-io-site repository](https://github.com/undertow-io/undertow-io-site).
