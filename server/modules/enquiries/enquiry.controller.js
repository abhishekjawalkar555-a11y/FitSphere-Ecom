const enquiryService = require("./enquiry.service");

//create enquiry(public)
const createEnquiry = async (req, res, next) => {
  try {
    const enquiry = await enquiryService.createEnquiry(req.body);
    res.status(201).json({
      success: true,
      message: "enquiry submited successfully!",
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

//getAllEnquiries(Admin)
const getAllEnquiries = async (req, res, next) => {
  try {
    const enquiries = await enquiryService.getAllEnquiries();
    res.status(200).json({
      success: true,
      message: "enquiries fetched successfully!",
      data: enquiries,
    });
  } catch (error) {
    next(error);
  }
};

//getEnquiryById(admin)
const getEnquiryById = async (req, res, next) => {
  try {
    const enquiry = await enquiryService.getEnquiryById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found!",
      });
    }

    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

//update enquiry status (Admin)
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Enquiry status is required",
      });
    }

    const enquiry = await enquiryService.updateEnquiryStatus(
      req.params.id,
      status,
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully",
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

//delete enquiry (admin)
const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await enquiryService.deleteEnquiry(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
};
