import { useTranslation } from '@roar/locales'

import './404-page.css'
import { basePath } from '@/constants'

const NotFoundPage = (): React.JSX.Element => {
  const { t } = useTranslation()
  return (
    <div className="container">
      <img src={`/${basePath}/not_found.png`} />
      <div className="error-message">
        <h1 className="error-title">{t('404_page_title')}</h1>
        <p className="error-description">{t('404_page_description')}</p>
        <a href={`/${basePath}/dashboard`} className="error-button">
          &#8592; {t('404_page_button')}
        </a>
      </div>
    </div>
  )
}

export default NotFoundPage
