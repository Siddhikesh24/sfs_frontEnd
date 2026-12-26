import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Page404() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container">
      <h1>Error 404: Page Not Found</h1>
      <p>Redirecting to the home page...</p>
    </div>
  );
}

export default Page404;