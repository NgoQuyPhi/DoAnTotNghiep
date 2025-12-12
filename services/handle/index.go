package handle

import (
	"Website/ShopHUB/services/model"

	"github.com/gin-gonic/gin"
)

func HomepageHandle(c *gin.Context) {
	cart := model.GetCartFromContext(c)
	c.HTML(200, "index.html", gin.H{
		"cart": cart,
	})
}
