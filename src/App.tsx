import { Route, Routes } from 'react-router-dom';
import Shell from './shell/Shell';
import { LLMProvider } from './llm/LLMProvider';
import { ContactsList } from './surfaces/contacts/ContactsList';
import { ContactDetail } from './surfaces/contacts/ContactDetail';
import { ContactImport } from './surfaces/contacts/ContactImport';
import { DealsList } from './surfaces/deals/DealsList';
import { DealDetail } from './surfaces/deals/DealDetail';
import { DealCreate } from './surfaces/deals/DealCreate';
import { CompaniesList } from './surfaces/companies/CompaniesList';
import { Settings } from './surfaces/settings/Settings';
import { DesignSystemPreview } from './surfaces/design-system/DesignSystemPreview';
import { ROUTES } from './routes';

export default function App() {
  return (
    <LLMProvider>
      <Shell>
        <Routes>
          <Route path={ROUTES.home} element={<ContactsList />} />
          <Route path={ROUTES.contacts} element={<ContactsList />} />
          <Route path={ROUTES.contactImport} element={<ContactImport />} />
          <Route path={ROUTES.contactDetail} element={<ContactDetail />} />
          <Route path={ROUTES.deals} element={<DealsList />} />
          <Route path={ROUTES.dealCreate} element={<DealCreate />} />
          <Route path={ROUTES.dealDetail} element={<DealDetail />} />
          <Route path={ROUTES.companies} element={<CompaniesList />} />
          <Route path={ROUTES.settings} element={<Settings />} />
          <Route path={ROUTES.designSystem} element={<DesignSystemPreview />} />
        </Routes>
      </Shell>
    </LLMProvider>
  );
}
