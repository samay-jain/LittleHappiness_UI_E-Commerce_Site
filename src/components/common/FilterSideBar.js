import React, { useState, useEffect } from "react";
import "./FilterSideBar.css";
import filterIcon from "../../images/filter.png";
import sortIcon from "../../images/sortDescending.png"
import { generateHeaders, getRequest } from "../utils/ApiHelper";
import Notification from "../utils/Notification";
import Constants from "../utils/Constants";
import { ENDPOINTS } from "../config/Endpoints";

export default function FilterSideBar(props) {

  const [categoriesList, setCategoriesList] = useState(null);

  const defaultFilters = {
    category: "All",
    gender: "All",
    age: "",
    sortOptions: []
  };

  const [selectedCategory, setSelectedCategory] = useState(defaultFilters.category);
  const [selectedGender, setSelectedGender] = useState(defaultFilters.gender);
  const [selectedAge, setSelectedAge] = useState(defaultFilters.age);
  const [selectedSortOptions, setSelectedSortOptions] = useState(defaultFilters.sortOptions);

  useEffect(() => {
    const fetchAllCategoryNames = async () => {
      const response = await getRequest(ENDPOINTS.CATEGORY.GET_ALL_NAMES, generateHeaders());
      if(response?.success === true) 
        setCategoriesList(response.data);
      else 
        Notification(Constants.MESSAGE.ERROR, Constants.CATEGORY.CATEGORIES_FETCH_FAIL);
    };
    if (categoriesList === null) fetchAllCategoryNames();
  }, [categoriesList]);

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    props?.setSelectedCategory(e.target.value);
  };

  const handleGenderChange = (e) => {
    setSelectedGender(e.target.value);
    props.setSelectedGender(e.target.value);
  };

  const handleAgeChange = (e) => {
    setSelectedAge(e.target.value);
    props.setSelectedAge(e.target.value);
  };

  const handleSortChange = () => {
    if(selectedSortOptions.includes("price")) {
      setSelectedSortOptions([]);
      props.setSelectedSortOptions([]);
    } 
    else {
      setSelectedSortOptions(["price"]);
      props.setSelectedSortOptions(["price"]);
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory(defaultFilters.category);
    setSelectedGender(defaultFilters.gender);
    setSelectedAge(defaultFilters.age);
    setSelectedSortOptions(defaultFilters.sortOptions);

    props.setSelectedCategory(defaultFilters.category);
    props.setSelectedGender(defaultFilters.gender);
    props.setSelectedAge(defaultFilters.age);
    props.setSelectedSortOptions(defaultFilters.sortOptions);
  };

  return (
    <div className="filterSideBarContainer">
      <Notification />

      <div className="filterSideBarRow">
        <span className="filterSideBarHeadingAndIconContainer">
          <h3 className="filterSideBarHeading">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.HEADING}</h3>
          <img className="filterSideBarFilterIcon" src={filterIcon} alt="Filter Icon" />
        </span>

        <div className="filterSideBarGroup">
          <label htmlFor="category" className="filterSideBarLabel">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.CATEGORY_DROPDOWN.HEADING}</label>
          <select id="category" className="filterSideBarSelect" value={selectedCategory} onChange={handleCategoryChange}>
            <option value="All">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.DROPDOWN_INITIAL_SELECTED_OPTION}</option>
            {categoriesList?.map((name, index) => (
              <option key={index} value={name}>{name}</option>
            ))}
          </select>
        </div>

        <div className="filterSideBarGroup">
          <label htmlFor="gender" className="filterSideBarLabel">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.HEADING}</label>
          <select id="gender" className="filterSideBarSelect" value={selectedGender} onChange={handleGenderChange}>
            <option value={window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.DROPDOWN_INITIAL_SELECTED_OPTION}>{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.DROPDOWN_INITIAL_SELECTED_OPTION}</option>
            <option value={window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.MALE}>{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.MALE}</option>
            <option value={window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.FEMALE}>{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.FEMALE}</option>
            <option value={window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.UNISEX}>{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.GENDER_DROPDOWN.UNISEX}</option>
          </select>
        </div>

        <div className="filterSideBarGroup">
          <label htmlFor="age" className="filterSideBarLabel">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.HEADING}</label>
          <select id="age" className="filterSideBarSelect" value={selectedAge} onChange={handleAgeChange}>
            <option value="">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.DROPDOWN_INITIAL_SELECTED_OPTION}</option>
            <option value="0-1">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["0-1"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="1-2">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["1-2"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="2-4">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["2-4"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="4-6">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["4-6"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="6-8">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["6-8"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="8-10">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["8-10"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="10-12">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["10-12"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="12-14">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["12-14"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
            <option value="14-16">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN["14-16"]} {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.AGE_DROPDOWN.YEARS}</option>
          </select>
        </div>
        <div className="filterSideBarClearBtnContainer">
          <button className="filterSideBarClearBtn" onClick={handleClearFilters}>
            {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.FILTERS.CLEAR_ALL_BTN}
          </button>
      </div>
      </div>

      <div className="filterSideBarRow">
        <span className="filterSideBarHeadingAndIconContainer">
          <h4 className="filterSideBarSortHeading">{window.LABELS.CUSTOMER_FILTER_SIDE_BAR.SORT.SORT_BY_HEADING}</h4>
          <img className="filterSideBarSortIcon" src={sortIcon} alt="Sort Icon" />
        </span>

        <div className="filterSideBarSortOptions">
          <label className="filterSideBarCheckboxLabel">
            <input
              type="checkbox"
              value="price"
              onChange={handleSortChange}
              checked={selectedSortOptions.includes("price")}
              className="filterSideBarCheckbox"
            />
            {window.LABELS.CUSTOMER_FILTER_SIDE_BAR.SORT.PRICE}
          </label>
        </div>
      </div>
    </div>
  );
}
