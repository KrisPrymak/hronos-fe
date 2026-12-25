import { Navigate } from "react-router-dom";
import { SWRConfig } from "swr";

import { getAuthTokens } from "@/shared/helpers/utils/get-auth-token";

const sessionCache = { provider: () => new Map() };

type ProtectedRouteProps = {
  children: React.ReactElement;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const tokens = getAuthTokens();

  if (!tokens?.accessToken) {
    return <Navigate to="/login" replace />;
  }

  return (
    <SWRConfig key={tokens.accessToken} value={sessionCache}>
      {children}
    </SWRConfig>
  );
};
