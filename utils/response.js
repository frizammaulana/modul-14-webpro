const success = (res, statusCode, data, message = 'Success') => {
    return res.status(statusCode).json({
        success: true,
        message: message,
        data: data
    });
};

const error = (res, statusCode, message) => {
    return res.status(statusCode).json({
        success: false,
        message: message
    });
};

module.exports = { success, error };