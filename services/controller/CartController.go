package controller

import (
	"Website/ShopHUB/services/model"
	"net/http"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func GetCart(c *gin.Context) {
	cart := model.GetCartFromContext(c)
	c.JSON(200, gin.H{
		"cart": cart,
	})
}

func UpdateItemQuantity(c *gin.Context) {
	type req struct {
		ProductID int `json:"productid"`
		Quantity  int `json:"quantity"`
	}

	var body req
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}
	session := sessions.Default(c)
	sessionID := session.Get("ID")
	cart := model.GetCartFromContext(c)

	cart.UpdateItemQuantity(body.ProductID, body.Quantity)
	model.UpdateCart(sessionID, cart)
	c.JSON(200, gin.H{
		"message": "Update Quantity Success",
	})
}

func AddToCart(c *gin.Context) {
	type req struct {
		Item         model.Product `json:"item"`
		ExistingItem bool          `json:"existingitem"`
	}

	var body req
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	// Retrieve the product from the database
	cart := model.GetCartFromContext(c)

	cart.AddItem(body.Item, body.ExistingItem)

	c.JSON(http.StatusOK, gin.H{"message": "Product added to cart"})
}
func RemoveFromCart(c *gin.Context) {
	type req struct {
		ProductID int `json:"productid"`
	}
	var body req
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	session := sessions.Default(c)
	sessionID := session.Get("ID")
	cart := model.GetCartFromContext(c)

	for _, item := range cart.Items {
		if int(item.ID) == body.ProductID {
			cart.RemoveItem(body.ProductID)
			break
		}
	}

	model.UpdateCart(sessionID, cart)
	c.JSON(200, gin.H{
		"message": "Delete Product From Cart Success",
	})
}
