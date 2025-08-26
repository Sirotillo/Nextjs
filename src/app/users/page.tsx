import { memo } from "react";
import UsersView from "../../components/users/UsersView";

const User = () => {
  return (
    <div className="User">
      <UsersView />
    </div>
  );
};

export default memo(User);
