import Image from "next/image";
import Slider from "../../components/Slider";
import Offer from "../../components/Offer";
import Featured from "../../components/Featured";

export default function Home() {
  return (
    <div>
        <Slider />
        <Featured />
        <Offer />
    </div>
  )
}
