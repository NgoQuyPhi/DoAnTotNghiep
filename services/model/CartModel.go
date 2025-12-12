package model

import (
	"sync"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

type CartItem struct {
	Product
	Quantity int `json:"quantity"`
}

var (
	cartData   = make(map[interface{}]*Cart)
	cartDataMu sync.Mutex
)

type Cart struct {
	Items     []CartItem `json:"items"`
	CartCount int        `json:"count"`
	Total     float64    `json:"total"`
}

func (c *Cart) CalculateTotal() {
	var total float64
	var cartcount int
	for _, item := range c.Items {
		total += item.Price * float64(item.Quantity)
		cartcount += item.Quantity
	}

	c.Total = total
	c.CartCount = cartcount
}
func (c *Cart) AddItem(item Product, ExistingItem bool) {
	if ExistingItem {
		c.UpdateItemQuantity(int(item.ID), 1)
		return
	}
	c.Items = append(c.Items, CartItem{
		Product:  item,
		Quantity: 1,
	})
	c.CalculateTotal()

}

func (c *Cart) RemoveItem(id int) {
	for i, item := range c.Items {
		if int(item.ID) == id {
			c.Items = append(c.Items[:i], c.Items[i+1:]...)
			break
		}
	}
	// Recalculate total after removing item
	c.CalculateTotal()
}

func (c *Cart) UpdateItemQuantity(id int, quantity int) {
	for i, item := range c.Items {
		if int(item.ID) == id {
			c.Items[i].Quantity += quantity
			break
		}
	}
	// Recalculate total after updating quantity
	c.CalculateTotal()
}

func GetCart(sessionID interface{}) *Cart {
	cartDataMu.Lock()
	defer cartDataMu.Unlock()
	cart, ok := cartData[sessionID]
	if !ok {
		cart = &Cart{
			Items: []CartItem{},
		}
		cartData[sessionID] = cart
	}
	return cart
}

func UpdateCart(sessionID interface{}, cart *Cart) {
	cartDataMu.Lock()
	defer cartDataMu.Unlock()
	cartData[sessionID] = cart
}

func GetCartFromContext(c *gin.Context) *Cart {
	// Retrieve the session ID from the request context
	sessionID := getSessionID(c)

	// Get the cart data for the current session
	return GetCart(sessionID)
}
func getSessionID(c *gin.Context) interface{} {
	session := sessions.Default(c)
	sessionID := session.Get("ID")
	if sessionID == nil {
		sessionID = ""
	}
	return sessionID

}
