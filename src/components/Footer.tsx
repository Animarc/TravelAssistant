import { useApp } from '../context/AppContext';
import { useTranslation } from '../hooks/useTranslation';

const Footer = () => {
  const { state } = useApp();
  const { t } = useTranslation(state.language);

  return (
    <footer className="site-footer">
      <p>
        {t('footerBeta')} | {t('footerContact')}:{' '}
        <a href="mailto:support@tabijilog.com">support@tabijilog.com</a>
        {' | '}<a href="/privacy/" lang="es">Privacidad</a>
        {' | '}<a href="/terms/" lang="es">Condiciones</a>
      </p>
    </footer>
  );
};

export default Footer;
