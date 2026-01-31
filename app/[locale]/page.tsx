import {useTranslations} from 'next-intl';

export default function HomePage() {
  const t = useTranslations('HomePage');

  return (
    <div>
      <main>
        <h1>{t('title')}</h1>
      </main>
    </div>
  );
}
