import { Routes } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { CategoryList } from './category-list/category-list';
import { ProductDetail } from './product-detail/product-detail';

import { BrandList } from './brand-list/brand-list';
import { UserList } from './user-list/user-list';
import { ProductUpdate } from './product-update/product-update';
import { ProductCreate } from './product-create/product-create';

export const routes: Routes = [
  {path:"products", component:ProductList},
  {path:"categories", component:CategoryList},
  {path:"brands", component:BrandList},
   {path:"users", component:UserList},
  {path:"products/detail/:id",
    component:ProductDetail
  },
  {path:"products/update/:id",
    component:ProductUpdate
  },
   {path:"products/create",
    component:ProductCreate
  }

];
