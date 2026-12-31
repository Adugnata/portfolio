import { copyFileSync } from 'node:fs';

// S3 serves each route as an extensionless HTML object.
for (const route of ['about', 'experience', 'skills', 'certifications', 'education', 'blog', 'body', 'mind', 'spirit']) {
    copyFileSync('build/index.html', 'build/' + route);
}
