import './Add.css'
import { assets } from '../../assets/admin_assets/assets'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'

const Add = ({ url }) => {

  const [img, setImg] = useState(null)
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad"
  })

  const onChangeHandler = (e) => {
    const { name, value } = e.target
    setData(prev => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("description", data.description)
    formData.append("price", Number(data.price))
    formData.append("category", data.category)
    formData.append("image", img)

    try {
      console.log("POSTING TO:", `${url}/api/meal/add`);

      const res = await axios.post(`${url}/api/meal/add`, formData)

      if (res.data.success) {
        setData({
          name: "",
          description: "",
          price: "",
          category: "Salad"
        })
        setImg(null) 
        toast.success(res.data.message)
      } else {
        toast.error(res.data.message)
      }
    } catch (error) {
      toast.error("Something went wrong")
      console.error(error);
    }
  }

  return (
    <div className='add'>
      <form className="flex-col" onSubmit={onSubmitHandler}>
        
        <div className="add-load flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img
              src={img ? URL.createObjectURL(img) : assets.upload_area}
              alt=""
            />
          </label>
          <input
            onChange={(e) => setImg(e.target.files[0])}
            type="file"
            id='image'
            hidden
            required
          />
        </div>

        <div className="add-name flex-col">
          <p>Meal Name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name='name'
            placeholder='Type here'
            required
          />
        </div>

        <div className="add-desc flex-col">
          <p>Meal Description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows='6'
            placeholder='State its description here'
            required
          />
        </div>

        <div className="add-catg-price">
          <div className="add-catg flex-col">
            <p>Meal Category</p>
            <select
              name="category"
              value={data.category}
              onChange={onChangeHandler}
            >
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          <div className="add-price flex-col">
            <p>Meal Price</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="number"
              name='price'
              placeholder='₦35000'
              required
            />
          </div>
        </div>

        <button type='submit' className='add-btn'>ADD</button>
      </form>
    </div>
  )
}

export default Add
