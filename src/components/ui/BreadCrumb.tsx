import { Link, useLocation } from "react-router"
import { formatLabel } from "../../utils/formatLabel "


const BreadCrumb = () => {
    const location = useLocation()
    const pathnames = location.pathname.split('/').filter(Boolean)
    return (
        <ul className="group flex gap-2 [&>li]:text-sm [&>li:last-child]:font-medium ">
            <li >
                <Link to={'/'} className="mr-2 hover:text-[#777]">Home</Link>/
            </li>
            {
                pathnames.map((name, indx) => {
                    const pathInx = [...pathnames].length-1;
                    const routeTo = `/${pathnames.splice(0, indx+1).join("/")}`;
                    const isLast = indx == pathInx;

                    return (
                        isLast ? (
                            <li key={indx}>{formatLabel(name)}</li>
                        ):
                        (
                            <li key={indx}>
                                <Link to={routeTo} className="mr-2 hover:text-[#777]">{formatLabel(name)}</Link>
                            </li>
                        )
                    )
                })
            }
        </ul>
    )
}

export default BreadCrumb
