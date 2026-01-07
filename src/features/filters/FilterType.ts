
export type FilterItem = {
    _id: string;
    name: string;
    slug: string
}

export type FilterList = {
    items: FilterItem[];
    name:string
}