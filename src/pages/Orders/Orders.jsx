import { useState } from 'react'
import { toast } from 'react-toastify'
import './Orders.css'
import { useEffect } from 'react'
import axios from 'axios'
import { assets } from '../../assets/admin_assets/assets'

const Orders = ({url}) => {

  const [orders, setOrders] = useState([])
  const fetchAllOrders = async () => {
    const res = await axios.get(url+"/api/order/list");
    if(res.data.success){
      setOrders(res.data.data)
    } else{
      toast.error("Error detected")
    }
  }

  const statusHandler = async (e, orderId) => {
    const res = await axios.post(url+"/api/order/status", {
      orderId,
      status: e.target.value
    })
    if(res.data.success){
      await fetchAllOrders();
    }
  }

  useEffect(()=> {
    fetchAllOrders();
  }, [])

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((ord, i) => (
          <div key={i} className='order-item'>
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className='order-meal'>
                {ord.items.map((it, i) => {
                  if (i===ord.items.length-1) {
                    return it.name + " x " +it.quantity
                  }
                  else{
                    return it.name + " x "+ it.quantity + ", "
                  }
                })}
              </p>
              <p className="order-name">{ord.address.firstName+" "+ord.address.lastName}</p>
              <div className="order-address">
                <p>{ord.address.street+","}</p>
                <p>{ord.address.city+", "+ord.address.state+", "+ord.address.country+", "+ord.address.zipcode}</p>
              </div>
              <p className="order-phone">{ord.address.phone}</p>
            </div>
            <p>Items : {ord.items.length}</p>
            <p>₦{ord.amount}</p>
            <select onChange={(e)=>statusHandler(e, ord._id)} value={ord.status}>
              <option value="Meal Processing">Meal Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders