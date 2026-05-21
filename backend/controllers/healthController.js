// controller for healthcheck
exports.healthCheck = (req,res) => {
    res.status(200).json({"status": 200});
}