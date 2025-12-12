package service

import (
	"Website/ShopHUB/services/model"
	"Website/ShopHUB/services/repository"
)

func GetAllProducts() ([]model.Product, error) {

	products, err := repository.GetAllProducts()
	if err != nil {
		return nil, err
	}
	return products, nil
}
