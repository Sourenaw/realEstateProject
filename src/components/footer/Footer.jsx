import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import footerPic from '../../assets/images/footerPic.svg'
import ZillowLogo from "../../assets/images/z-logo-default-visual-refresh.svg"
function Footer(){
    return (
      <div className="w-full border-t border-gray-300 flex flex-col gap-6 pt-6 mt-6">
        <div className="w-1/2 m-auto">
          <p className="text-center text-[10px] text-gray-600">
            For listings in Canada, the trademarks REALTOR®, REALTORS®, and the
            REALTOR® logo are controlled by The Canadian Real Estate Association
            (CREA) and identify real estate professionals who are members of
            CREA. The trademarks MLS®, Multiple Listing Service® and the
            associated logos are owned by CREA and identify the quality of
            services provided by real estate professionals who are members of
            CREA. Used under license.
          </p>
        </div>

        <div className="flex gap-2 items-center m-auto">
          <img src={ZillowLogo} />
          <p className="text-[12px]">Follow us:</p>
          <a target='_blank' href="https://www.facebook.com/Zillow">
            <FaFacebook size="30px" className="text-[#1B77F2]" />
          </a>
          <a target='_blank' href="https://www.instagram.com/zillow/">
            <FaInstagram size="30px" className="text-[#1B77F2]" />
          </a>
          <a target='_blank' href="https://www.tiktok.com/@zillow">
            <FaTiktok size="30px" className="text-[#1B77F2]" />
          </a>
        </div>

        <div className="w-full">
          <img className="m-auto" src={footerPic} />
        </div>
      </div>
    );
}
export default Footer