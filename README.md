# YouTube AI Studio

استوديو إنتاج فيديوهات YouTube عربية باستخدام Remotion وFFmpeg، مع تصميم حركي قابل لإعادة الاستخدام بدلاً من عروض الصور الثابتة.

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح Remotion Studio واختر Composition باسم `AIWorkflowShort`.

## الفحص والبناء

```bash
npm run lint
npm run build
```

## الملفات الأساسية

- `AGENTS.md`: قواعد العمل والإنتاج.
- `brand.md`: الهوية البصرية والصوتية.
- `content_queue.csv`: بنك الأفكار وحالات الإنتاج.
- `src/Composition.tsx`: قالب الحركة التجريبي.

## الأمان

لا تضع مفاتيح YouTube OAuth أو API keys أو ملفات `client_secret.json` داخل GitHub. ضعها محلياً في `secrets/`، وهي مستبعدة من Git عبر `.gitignore`.

## المصادر

- [Remotion](https://github.com/remotion-dev/remotion)
- [Remotion documentation](https://www.remotion.dev/docs)
- [FFmpeg](https://github.com/FFmpeg/FFmpeg)
