import { Outlet, useNavigation } from "react-router-dom";
import CartOverView from "../features/cart/CartOverView";
import Header from "./Header";
import Loader from "./Loader";
import SearchOrder from "../features/order/SearchOrder";

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="layout">
      {isLoading && <Loader />}

      <Header />
      <SearchOrder />

      <main>
        <h1>Content</h1>
        <Outlet />
      </main>

      <CartOverView />
    </div>
  );
}

export default AppLayout;
