/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import "./Footer.css"
import Route from '../utils/Routes';
export default function Footer() {

    return (
    <footer className="footerPageContainer">
        <div className="footerPagePopularSearches">
        <h3>{window.LABELS.FOOTER.POPULAR_SEARCHES}</h3>
        <p>
            {[
            "Boys Sherwani", "Girls Jackets", "Girls Frocks", "Boys Jackets", "Girls Leggings",
            "Girls Gowns", "Baby Girl Onesies", "Baby Boy Onesies", "Baby Girls Rompers",
            "Baby Boy Rompers", "Baby Clothes", "Girls Clothes", "Boys Clothes", "Boys Tshirts",
            "Girls Tops", "Boys Jeans", "Girls Jeans", "Boys Shirts", "Girls Tshirts"
            ].map((item, index) => (
            <span key={index}>
                <a href={Route.PRODUCTS_PAGE}>{item}</a>
                {index !== 18 && " | "}
            </span>
            ))}
        </p>
        </div>

        
        <div className='footerPageComponentRow'>
            <div className="footerPageHelp">
                <p>{window.LABELS.FOOTER.NEED_HELP_TEXT}</p>
                <a href="#">{window.LABELS.FOOTER.KNOWLEDGE_CENTER_TEXT}</a>
            </div>

            <div className="footerPageSupport">
                <p>{window.LABELS.FOOTER.ALL_TIME_SUPPORT}</p>
                <a href={`mailto:${window.LABELS.FOOTER.CONTACT_EMAIL_ADDRESS}`}>{window.LABELS.FOOTER.CONTACT_EMAIL_ADDRESS}</a>
            </div>

            <div className="footerPageDownloadApps">
                <p>{window.LABELS.FOOTER.DOWNLOAD_OUR_APP_TEXT}</p>
            <div>
                <a href="#">{window.LABELS.FOOTER.APPLE_TEXT}</a>
                <a href="#">{window.LABELS.FOOTER.ANDROID_TEXT}</a>
            </div>
            </div>

            <div className="footerPageConnect">
                <p>{window.LABELS.FOOTER.CONNECT_WITH_US}</p>
                <div>
                    <a href="#">{window.LABELS.FOOTER.FACEBOOK_TEXT}</a>
                    <a href="#">{window.LABELS.FOOTER.TWITTER_TEXT}</a>
                    <a href="#">{window.LABELS.FOOTER.INSTAGRAM_TEXT}</a>
                    <a href="#">{window.LABELS.FOOTER.PINTEREST_TEXT}</a>
                </div>
            </div>
        </div>



        <div className="footerPageInfo">
        <p>{window.LABELS.FOOTER.COPYRIGHT_RESERVED_TEXT}</p>
        <div>
            <a href="#">{window.LABELS.FOOTER.ABOUT_US_TEXT}</a>
            <a href="#">{window.LABELS.FOOTER.TERMS_OF_SERVICE_TEXT}</a>
            <a href="#">{window.LABELS.FOOTER.PRIVACY_POLICY_TEXT}</a>
        </div>
        </div>
    </footer>
    );
}

