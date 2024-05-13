import {  Routes, Route, Switch, Navigate} from "react-router-dom";
import { Suspense, lazy } from 'react';
import Home from "../components/Home/index";
import DescribeSearch from "../components/DescribeSearch";
import UploadImgSearch from "../components/UploadImgSearch";
import MapSearch from "../components/MapSearch";
import SearchAniResult from "../components/PublicPage/SearchAniResult";
import MapSearchResult from "../components/MapSearch/MapSearchResult";
import References from "../components/References"
import AnimalAttack from "../components/AnimalAttack/"
import SafetyInfo from "../components/AnimalAttack/SafetyInfo"
import HospitalInfo from "../components/AnimalAttack/HospitalInfo"
import AnimalLocationResult from "../components/MapSearch/AnimalLocationResult.js";
import NameSearchResult from "../components/NameSearchResult/NameSearchResult.js";
import TopTenAnimal from "../components/TopTenAnimal/TopTenAnimal.js"
import Conversation from "../components/Conservation/Conversation.js";
import OrganizationDetail from "../components/Conservation/OrganizationDetail.js";
import CompareOrganization from "../components/Conservation/CompareOrganization.js";


function AppRoutes() {
    return (
      //    <BrowserRouter>
            <Routes>
                <Route path ="/"  element={<Home/>} />
                <Route path ="/describe-search"  element={<DescribeSearch/>} />
                <Route path ="/upload-img-search"  element={<UploadImgSearch/>} />
                <Route path ="/map-search"  element={<MapSearch/>} />
                <Route path ="/top-ten-animal"  element={<TopTenAnimal/>} />
                <Route path ="/search-ani-result"  element={<SearchAniResult/>} />
                <Route path ="/map-search-result"  element={<MapSearchResult/>} />
                <Route path ="/references" element={<References/>} />
                <Route path ="/animal-attack" element={<AnimalAttack/>} />
                <Route path ="/safety-info" element={<SafetyInfo/>} />
                <Route path ="/hospital-info" element={<HospitalInfo/>} />
                <Route path ="/animal-location-result"  element={<AnimalLocationResult/>} />
                <Route path ="/name-search-result"  element={<NameSearchResult/>} />
                <Route path ="/conservation"  element={<Conversation/>} />
                <Route path ="/conservation_detail"  element={<OrganizationDetail/>} />
                <Route path ="/compare_detail"  element={<CompareOrganization/>} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
      //    </BrowserRouter>
    );
  };
export default AppRoutes;