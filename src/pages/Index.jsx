
import { Navigate } from 'react-router-dom';

const Index = () => {
  // Use Navigate component for immediate redirect without showing the loading page
  return <Navigate to="/" replace />;
};

export default Index;
