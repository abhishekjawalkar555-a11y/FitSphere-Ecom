const Enquiry = require ("./enquiry.model");

//create Enquiry
const createEnquiry = async (enquiryData) => {
    return await Enquiry.create(enquiryData);
};

//getAllEnquiries
const getAllEnquiries = async () => {
    return await Enquiry.find().sort({
        createdAt : -1
    });
};

//getEnquiryById
const getEnquiryById = async (id) => {
    return await Enquiry.findById(id);
};

//update enquiry status
const updateEnquiryStatus = async (id , status) => {
    return await Enquiry.findByIdAndUpdate(
        id , 
        { status },
        {
            new : true , 
            runValidators : true
        }
    );
};

//delete enquiry
const deleteEnquiry = async (id) => {
    return await Enquiry.findByIdAndDelete(id);
};

module.exports = {
    createEnquiry,
    getAllEnquiries,
    getEnquiryById,
    updateEnquiryStatus,
    deleteEnquiry
};