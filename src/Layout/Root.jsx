import React from "react";
import Header from "../Components/Header";
import { Outlet, useNavigation } from "react-router";
import LoaderComponent from "../Components/LoaderComponent";
import DiffOrCui from "../ContextAPI/DiffOrCui";
import FiltaringItemcontext from "../ContextAPI/FiltaringItemcontext";

const Root = () => {
  const navigation = useNavigation();

  return (
    <div>
      <FiltaringItemcontext>
        <DiffOrCui>
          <Header />
          <div>
            {navigation.state === "loading" ? <LoaderComponent /> : <Outlet />}
          </div>
        </DiffOrCui>
      </FiltaringItemcontext>
    </div>
  );
};

export default Root;
