import { Navigate } from 'react-router-dom';
import { useCompany } from '../../../context/CompanyContext';

export default function Writing() {
  const { base } = useCompany();
  return <Navigate to={base} replace />;
}
