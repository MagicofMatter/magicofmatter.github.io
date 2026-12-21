# The Magic of Matter companion
Companion Website for the book Magic of Matter by Aliza Phillips. This will go over videos and troubleshooting steps of the demonstrations.
## Website

Visit the companion website:

https://magicofmatter.github.io/

## Contributing Troubleshooting Articles

This website uses Jekyll and Markdown to automatically
generate troubleshooting articles.

You do not need coding experience or Visual Studio Code
to contribute articles.

### Step 1: Open GitHub

1. Sign in to GitHub.
2. Open the Magic of Matter repository.
3. Navigate to the `templates` folder.
4. Open `troubleshooting-template.md`.
5. Click the Raw button and copy the template.

### Step 2: Create an Article

1. Navigate to the `troubleshooting` folder.
2. Click Add file > Create new file.
3. Enter a filename such as:

   `topic-003/index.md`

4. Paste the troubleshooting template.

### Step 3: Customize the Article

Update the YAML front matter:

```yaml
---
layout: article
title: Example Troubleshooting Article
category: General
permalink: /troubleshooting/topic-003/
---
```

Replace the example title and article content.

Available example categories:

- General
- Equipment
- Experiments
- Safety

New categories can be added as needed.

### Step 4: Submit Changes

1. Select the option to create a new branch.
2. Enter a short description of the changes.
3. Click Propose changes.
4. Create a pull request.
5. Wait for the repository maintainer to review it.

Do not commit directly to the main branch.

### Step 5: Publication

After the pull request is approved and merged:

1. GitHub Pages rebuilds the website.
2. Jekyll generates the troubleshooting article.
3. The article automatically appears in its category.
4. Readers can find it using the troubleshooting search.

## Article Writing Guidelines

Every troubleshooting article should include:

- A clear problem description
- Common symptoms
- Possible causes
- Step-by-step troubleshooting instructions
- Verification steps
- Relevant safety warnings

Use clear language suitable for readers of the book.

## Important

Do not change existing article permalinks.

These URLs may eventually be printed in the book
and should remain stable.
