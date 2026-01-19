import type {Metadata} from "next";
import React from "react";
import {DataTable} from 'primereact/datatable';
import {Column} from "primereact/column";
import {Card} from 'primereact/card';
import {BreadCrumb} from "primereact/breadcrumb";
import {MenuItem} from "primereact/menuitem";

export const metadata: Metadata = {
    title:
        "Quản lý quyền",
    description: "Hệ thống của Chào mào",
};

export default function PermissionManagement() {
    const homeBreadCrumb:MenuItem = {label:"Trang chủ",url:"/", icon: "pi pi-home"};
    const breadCrumbItems: MenuItem[] = [
        {label:"Quản lý phân quyền",url:"/permission-management", icon: "pi pi-pencil"},
    ]

    const dataFiltered = [];

    const products = [
        {code: "PRD1", name: "Quần áo", category: "Thời trang", quantity: 1},
        {code: "PRD2", name: "Giày dép", category: "Thời trang", quantity: 15},
        {code: "PRD3", name: "Thời trang", category: "Thời trang", quantity: 61},
        {code: "PRD4", name: "Mũ", category: "Thời trang", quantity: 123},
    ]


    return (
        <>
            <div>
                <BreadCrumb className="dark:text-white border-b border-gray-100 dark:border-white/[0.05]"  model={breadCrumbItems} home={homeBreadCrumb} />

                <Card title="">
                    <DataTable className="dark:border-white/[0.05]" filterDisplay="row"
                               globalFilterFields={['code', 'name', 'category', 'quantity']}
                               paginator={true} rows={10}
                        value={products} removableSort tableStyle={{minWidth: '50rem'}}>
                        <Column field="code" header="Code" sortable filter filterField="code"  style={{width: '25%'}}></Column>
                        <Column field="name" header="Name" sortable filter filterField="name" style={{width: '25%'}}></Column>
                        <Column field="category" header="Category" sortable filterField="category" filter  style={{width: '25%'}}></Column>
                        <Column field="quantity" header="Quantity" sortable filterField="quantity" filter  style={{width: '25%'}}></Column>
                    </DataTable>
                </Card>
            </div>
        </>

    )
}