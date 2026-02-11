import { NavLink } from 'react-router-dom'
import './Aside.css'
import {BiCart, BiCheckCircle, BiPlusCircle} from 'react-icons/bi'

const Aside = () => {
  return (
    <div className='side'>
        <div className="side-opts">
            <NavLink to='/add' className="side-opt">
                <BiPlusCircle className='icon' />
                <p>Add Items</p>
            </NavLink>
            <NavLink to='/list' className="side-opt">
                <BiCheckCircle className='icon' />
                <p>List Items</p>
            </NavLink>
            <NavLink to='/orders' className="side-opt">
                <BiCart className='icon'/>
                <p>Order Items</p>
            </NavLink>
        </div>
    </div>
  )
}

export default Aside