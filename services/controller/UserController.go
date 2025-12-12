package controller

import (
	"Website/ShopHUB/services/model"
	"Website/ShopHUB/services/service"
	"net/http"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func LoginRender(c *gin.Context) {
	c.HTML(200, "login.html", nil)
}

func LoginHandle(c *gin.Context) {
	var LoginData model.UserLogin

	err := c.ShouldBind(&LoginData)

	if err != nil {
		c.HTML(http.StatusBadRequest, "notice.html", gin.H{
			"err": err.Error(),
		})
		return
	}

	if LoginData.Email == "" || LoginData.PassWord == "" {
		c.HTML(http.StatusBadRequest, "notice.html", gin.H{
			"err": "Email and Password must not be empty",
		})
		return
	}

	data, isAuthen, err := service.LoginService(LoginData)

	if err != nil {
		c.HTML(http.StatusBadRequest, "notice.html", gin.H{
			"err": err.Error(),
		})
		return
	}

	if isAuthen {
		session := sessions.Default(c)
		session.Set("ID", data.UserId)
		session.Set("first_name", data.FirstName)
		session.Set("name", data.Name)
		session.Set("role", data.Role)
		session.Set("email", data.Email)
		session.Set("isauthenticated", isAuthen)
		session.Save()
	}

	c.Redirect(303, "/")
}

func LogoutHandle(c *gin.Context) {
	session := sessions.Default(c)
	session.Clear()
	session.Save()
	c.Redirect(303, "/")
}

func SignUpRender(c *gin.Context) {
	c.HTML(200, "sign_up.html", nil)
}

func SignUpHandle(c *gin.Context) {
	var SignUpData model.SignupData

	err := c.ShouldBindJSON(&SignUpData)
	if err != nil {
		c.JSON(400, gin.H{
			"err": err.Error(),
		})
		return
	}

	err = service.SignUpService(SignUpData)
	if err != nil {
		c.JSON(400, gin.H{
			"err": err.Error(),
		})
		return
	}
	c.JSON(200, gin.H{
		"message": "Sign up successful",
	})
}

func GetUserAddresses(id uint) ([]model.Address, error) {
	var address []model.Address
	address, err := service.GetAddressesByUserID(id)
	if err != nil {
		return nil, err
	}
	return address, nil

}

func EditProfileRender(c *gin.Context) {
	session := sessions.Default(c)
	email := session.Get("email")

	var user, err = service.GetUserByEmail(email.(string))
	if err != nil {
		c.JSON(500,
			gin.H{"err": "Failed to retrieve user data"},
		)
		return
	}
	address, err := GetUserAddresses(uint(user.UserId))
	if err != nil {
		c.JSON(500, gin.H{"err": "Failed to retrieve user addresses"})
		return
	}

	c.HTML(200, "edit_profile.html",
		gin.H{
			"first_name": user.FirstName,
			"name":       user.Name,
			"email":      user.Email,
			"phone":      user.Phone,
			"addresses":  address,
		},
	)
}
