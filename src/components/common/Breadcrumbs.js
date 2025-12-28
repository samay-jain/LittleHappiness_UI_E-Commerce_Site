import { useLocation, Link } from "react-router-dom"
import "./Breadcrumbs.css"
export default function Breadcrumbs() {

    const location = useLocation();

    let currentLink = [];

    const crumbs = location.pathname.split("/")
    .filter(crumbs => crumbs !== '')
    .map(crumb=>{
        currentLink.push(`/${crumb}`);
        return (
            <div className="crumb" key={crumb}>
                <Link to={currentLink.join('')}>{crumb}</Link>
            </div>
        )
    })

  return (
    (location.pathname!=='/home' && location.pathname!=='/home/') &&
    <div className="breadcrumbs">
      {crumbs}
    </div>
  )
}
