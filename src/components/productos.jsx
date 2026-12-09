'use client'

import { Form, Button, CreateIcon, DeleteIcon, Modal, UpdateIcon, ViewIcon, Prefetch } from "@/components/simpleui";
import { createProducto, deleteProducto, updateProducto } from "@/lib/actions/productos";
import Image from '@/components/SafeImage';
import { defaultImage } from '@/lib/constants';
import { ViewTransition } from "@/components/view-transition";

const fields = (data) => [
    {
        name: "imagenUrl",
        label: "Imagen del producto",
        component: "InputImage",
        width: 240,
        height: 240,
        className: "self-center"
    },
    {
        name: "nombre",
        label: "Nombre del producto",
        component: "InputText",
        required: true
    },
    {
        name: "precio",
        label: "Precio (€)",
        component: "InputNumber",
        step: "0.01",
        min: "0",
        value: data?.precio ?? 0
    },
    {
        name: "stock",
        label: "Stock",
        component: "InputNumber",
        step: "1",
        min: "0",
        value: data?.stock ?? 0
    },
    {
        name: "marcaId",
        label: "Marca",
        component: "InputSelect",
        options: [
            ["Sin marca", "", !(data.marca?.id ?? data.marcaId)],
            ...(data?.marcasIdNombre?.map(({ id, nombre }) => ([nombre, id, (data.marca?.id ?? data.marcaId) == id])) ?? [])
        ]
    },
    {
        name: "categorias",
        label: "Categorías",
        component: "InputGroup",
        multiple: true,
        options: data?.categoriasIdNombre?.map(({ id, nombre }) => ([nombre, id, data?.categorias?.find(c => c.categoriaId == id)])) ?? []
    }
]

const FormProducto = ({ data = {}, action, disabled }) => {

    const submit = () => {
        switch (action) {
            case createProducto: return {
                color: "green",
                component: "Submit",
                labels: ["Crear producto", "Creando producto ..."],
            }

            case updateProducto: return {
                color: "orange",
                component: "Submit",
                labels: ["Guardar cambios", "Guardando cambios ..."],
            }

            case deleteProducto: return {
                color: "red",
                component: "Submit",
                labels: ["Eliminar producto", "Eliminando producto ..."]
            }
            default:
                return null
        }
    }

    const submitField = submit();

    return (
        <Form
            data={data}
            action={action}
            disabled={disabled}
            fields={[
                ...fields(data),
                ...(submitField ? [submitField] : [])
            ]}
        />
    )
}

const CreateButton = () => (
    <Button color="green">
        <CreateIcon className={"size-4 md:size-6"} />
    </Button>
)

const UpdateButton = () => (
    <Button color="orange">
        <UpdateIcon className={"size-4 md:size-6"} />
    </Button>
)

const DeleteButton = () => (
    <Button color="red">
        <DeleteIcon className={"size-4 md:size-6"} />
    </Button>
)

const ViewButton = () => (
    <Button color="blue">
        <ViewIcon className={"size-4 md:size-6"} />
    </Button>
)

export const CreateProducto = ({ data = {} }) => (
    <Modal trigger={<CreateButton />} className="my-1">
        <h2 className="text-xl font-bold mb-4 text-green-400">Nuevo producto</h2>

        <FormProducto data={data} action={createProducto} />
    </Modal>
)

export const UpdateProducto = ({ data = {} }) => (
    <Modal trigger={<UpdateButton />}>
        <h2 className="text-xl font-bold mb-4 text-orange-400">Editar producto</h2>

        <FormProducto data={data} action={updateProducto} />
    </Modal>
)

export const DeleteProducto = ({ data = {} }) => (
    <Modal trigger={<DeleteButton />}>
        <h2 className="text-xl font-bold mb-4 text-red-400">Eliminar producto</h2>

        <FormProducto data={data} action={deleteProducto} disabled />
    </Modal>
)

export const ViewProducto = ({ data = {} }) => (
    <Modal trigger={<ViewButton />}>
        <h2 className="text-xl font-bold mb-4 text-blue-400">Información del producto</h2>

        <FormProducto data={data} action={async () => ({ type: "success" })} disabled />
    </Modal>
)

const Etiquetas = ({ data }) => (
    <div className="flex flex-wrap gap-1 mt-1">
        <span className="px-2 py-0.5 text-xs rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-200">
            {data.marca ? data.marca.nombre : "Sin marca"}
        </span>
        {data.categorias?.map(({ categoria }) => categoria &&
            <span key={categoria.id} className="px-2 py-0.5 text-xs rounded-full bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-200">
                {categoria.nombre}
            </span>
        )}
    </div>
)

export const CardProducto = ({ prefix, data, actions }) => (
    <div className="p-4 xl:p-2 flex flex-col xl:items-center xl:flex-row gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-600 not-xl:rounded-md not-xl:shadow-md not-xl:shadow-current/20 xl:bg-inherit xl:dark:bg-inherit">

        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_auto] gap-2">
                <ViewTransition name={`producto-imagen-${data.id}`}>
                    <Image src={data.imagenUrl || defaultImage} alt={data.nombre || 'producto'} width={80} height={80} className="object-cover rounded-md shadow-sm" />
                </ViewTransition>

                <div>
                    <div className="font-semibold ">{data.nombre}</div>

                    <div className="text-sm text-gray-500 dark:text-gray-300">Precio: {data.precio} € · Stock: {data.stock} uds.</div>

                    <Etiquetas data={data} />
                </div>
            </div>
        </Prefetch>

        {actions &&
            <div className="flex gap-1 self-end"
                onClick={e => e.stopPropagation()}
            >
                {actions.map((Action, index) =>
                    <Action key={index} data={data} />
                )}
            </div>
        }
    </div >
)

export const Card2Producto = ({ prefix, data, actions }) => (

    <div className="p-4 xl:p-2 flex flex-col xl:items-center xl:flex xl:flex-row xl:justify-between bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-600 not-xl:rounded-md not-xl:shadow-md not-xl:shadow-current/20 xl:bg-inherit xl:dark:bg-inherit">

        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_1fr] gap-2">
                <ViewTransition name={`producto-imagen-${data.id}`}>
                    <Image src={data.imagenUrl || defaultImage} alt={data.nombre || 'producto'} width={80} height={80} className="object-cover rounded-md shadow-sm xl:size-10" />
                </ViewTransition>

                <div className="flex flex-col gap-2 items-start xl:items-center xl:grid xl:grid-cols-[2fr_1fr_1fr_3fr] ">
                    <div className="font-semibold ">{data.nombre}</div>

                    <div className="text-sm text-gray-500 dark:text-gray-300">{data.precio} €</div>

                    <div className="text-sm text-gray-500 dark:text-gray-300">{data.stock} uds.</div>

                    <Etiquetas data={data} />
                </div>
            </div>
        </Prefetch>

        {actions &&
            <div className="flex gap-1 justify-end"
                onClick={e => e.stopPropagation()}
            >
                {actions.map((Action, index) =>
                    <Action key={index} data={data} />
                )}
            </div>
        }
    </div>
)
