const ensureAuthenticated = require('../Middlewares/auth');

const router = require('express').Router();

router.get('/', ensureAuthenticated, (req, res)=>{
    console.log('logged in user details', req.user)
    res.status(200).json([
        {
            name: "mobile",
            price: 100000
        },
        {
            name: "tv",
            price: 20000
        }
    ])
});

module.exports = router;