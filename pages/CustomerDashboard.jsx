import MapView from "../components/MapView"
import OfferCard from "../components/OfferCard"

export default function CustomerDashboard(){

return(

<div className="p-6">

<h1 className="text-2xl font-bold mb-4">
Nearby Offers
</h1>

<MapView/>

<div className="grid grid-cols-3 gap-4 mt-6">

<OfferCard
store="Nike"
product="Running Shoes"
discount={20}
/>

</div>

</div>

)

}