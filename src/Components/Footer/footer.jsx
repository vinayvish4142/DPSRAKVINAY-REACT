import React from 'react';
import '../../Components/Footer/footer';
import '../../Components/Footer/footer.css';

export default function Footer() {
return (
<footer className="footer">
<p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
</footer>
);
}