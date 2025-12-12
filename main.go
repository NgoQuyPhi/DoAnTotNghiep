package main

import (
	"Website/ShopHUB/services/config"
	"Website/ShopHUB/services/controller"

	"github.com/gin-contrib/sessions"
	"github.com/gin-contrib/sessions/cookie"
	"github.com/gin-gonic/gin"
)

func main() {
	config.InitDB()
	router := gin.Default()
	router.Static("/static", "./static")
	router.LoadHTMLGlob("templates/*")
	router.Use(sessions.Sessions("mysession", cookie.NewStore([]byte("secret"))))
	router.GET("/", func(c *gin.Context) {
		session := sessions.Default(c)

		name := session.Get("name")
		email := session.Get("email")
		role := session.Get("role")
		firstname := session.Get("first_name")
		isauthenticated := session.Get("isauthenticated")
		if role == "admin" {
			c.Redirect(200, "/admin")
		}
		c.HTML(200, "index.html", gin.H{
			"name":       name,
			"email":      email,
			"isauth":     isauthenticated,
			"first_name": firstname,
		})
	})
	Cart := router.Group("/cart")
	{
		Cart.GET("/", controller.GetCart)
		Cart.POST("/add", controller.AddToCart)
		Cart.POST("/update", controller.UpdateItemQuantity)
		Cart.POST("/remove", controller.RemoveFromCart)
	}
	router.GET("/products", controller.GetAllProducts)
	router.POST("/product/:id")
	User := router.Group("/user")
	{
		User.GET("/login", controller.LoginRender)
		User.POST("/login", controller.LoginHandle)
		User.GET("/logout", controller.LogoutHandle)
		User.GET("/sign_up", controller.SignUpRender)
		User.POST("/sign_up", controller.SignUpHandle)
		User.GET("/edit_profile", controller.EditProfileRender)
	}
	router.Run()
}
