
import { NavLink } from 'react-router-dom'


function Navbar() {
  return (
    <div>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/curriculum">Curriculum</NavLink>
      <NavLink to='/progress'>Progress</NavLink>
    </div>
  )
}

export default Navbar
