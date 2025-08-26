import { memo } from "react";
import RecipesView from "../../components/recipes/RecipesView";

const Recipe = () => {
  return (
    <div className="Recipe">
      <RecipesView />
    </div>
  );
};

export default memo(Recipe);
