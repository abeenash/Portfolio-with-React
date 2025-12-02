// Footer Component
const Footer = ({name="Abhi"}) => {
    return (
        <footer className="py-10 bg-slate-900 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
            <p className="mt-1">Built with React, Tailwind CSS & Framer Motion</p>
        </footer>
    )
}
export default Footer;