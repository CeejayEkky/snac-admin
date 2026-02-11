import { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ url }) => {
  const [list, setList] = useState([]);
  const fetchList = async () => {
    try {
      const res = await axios.get(`${url}/api/meal/list`);
      if (res.data.success) {
        setList(res.data.data);
      } else {
        toast.error("Error detected");
      }
    } catch (error) {
      toast.error("Backend not reachable");
      console.error(error);
    }
  };

  const delMeal = async (mealId) => {
    const res = await axios.post(`${url}/api/meal/delete`, { id: mealId });

    if (res.data.success) {
      toast.success(res.data.message);
      fetchList(); // refetch updated list
    } else {
      toast.error("Error in deleting meal");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Available MealsList</p>
      <div className="list-tab">
        <div className="list-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((it, i) => {
          return (
            <div key={i} className="list-format">
              <img src={`${url}/images/` + it.image} alt="" />
              <p>{it.name}</p>
              <p>{it.category}</p>
              <p>₦{it.price}</p>
              <p className="del" onClick={() => delMeal(it._id)}>
                x
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;
