import DonationBox from "../../../Component/DonationBox";
import HelpSection from "../../../Component/HelpSection";
import ImageSlider from "../../../Component/Slider";
import Support from "../../../Component/Support";

const Home = () => {
  return (
    <div>
      <ImageSlider />
      <DonationBox/>
      <Support/>
      <HelpSection/>
    </div>
  );
};

export default Home;
