function testUserController(req, res) {
   try {
      res.status(200).send({
        success: true,
        message: 'Test user data fetched successfully'
      })
   } catch (error) {
     console.error("Error in tes`tUserController:", error);
   }
}

module.exports = { testUserController };