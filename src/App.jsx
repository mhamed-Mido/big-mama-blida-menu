import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import CategoryNavigation from "./Components/CategoryNavigation"
import CategorySection from "./Components/CategorySection"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"
import menu from "./data/menu"
function App() {
  
  return (
    <>
    <Navbar/>
    <Hero/>
    <CategoryNavigation menu={menu}/>
     <main id="menu">
        {menu.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
          />
        ))}
      </main>
 
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
