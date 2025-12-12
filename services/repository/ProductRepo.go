package repository

import (
	"Website/ShopHUB/services/config"
	"Website/ShopHUB/services/model"
)

func GetAllProducts() ([]model.Product, error) {
	var products []model.Product
	err := config.DB.Table("products").Find(&products).Error
	if err != nil {
		return nil, err
	}
	return products, nil
}

func GetProductByID(id uint) (*model.Product, error) {
	var product model.Product
	err := config.DB.Table("products").First(&product, id).Error
	if err != nil {
		return nil, err
	}
	return &product, nil
}
