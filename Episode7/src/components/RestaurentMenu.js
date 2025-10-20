import React from "react";
import Shimmar from "./Shimmar";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { IMAGE } from "../../utils/constants";

const RestaurentMenu = () => {
  const resId = useParams();
  const [chinese, setChinese] = useState();
  const [resInfo, setResInfo] = useState();
  useEffect(() => {
    fetchMenu();
  }, []);
  const fetchMenu = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=22.057437&lng=78.9381729&restaurantId=150602&catalog_qa=undefined&submitAction=ENTER"
    );
    const json = await data.json();
    setResInfo(json);
    setChinese(
      resInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]
        ?.card?.card?.itemCards
    );
  };

  // console.log(chineseArray);
  const restaurantInfo = resInfo?.data?.cards[2]?.card?.card?.info;
  // console.log(resInfo?.data?.cards[2]?.card?.card?.info?.name);
  return resInfo === null || resId === null ? (
    <Shimmar />
  ) : (
    <div>
      {restaurantInfo ? (
        <>
          <h1>{restaurantInfo.name}</h1>
          <p>
            {restaurantInfo.cuisines?.join(",")} -{" "}
            {restaurantInfo.costForTwoMessage}
          </p>
        </>
      ) : (
        <p>Loading restaurant info...</p>
      )}
      <ul>
        {chinese ? (
          chinese.map((obj) => {
            <li>obj.info.itemBadge.name</li>;
          })
        ) : (
          <p>Loading ...</p>
        )}
      </ul>
    </div>
  );
};
export default RestaurentMenu;
