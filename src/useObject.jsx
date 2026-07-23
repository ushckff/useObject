import { useState } from "react";

export const useObject = (initialValue = {}) => {
  const [object, setObject] = useState(initialValue);

  function updateObject(value) {
    setObject((cur) => {
      const newValue = typeof value === "function" ? value(cur) : value;

      return {
        ...cur,
        ...newValue,
      };
    });
  }

  return [object, updateObject];
};
