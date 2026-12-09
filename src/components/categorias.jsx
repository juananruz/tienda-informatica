'use client'

import { Form, Button, CreateIcon, DeleteIcon, Modal, UpdateIcon, ViewIcon, Prefetch } from "@/components/simpleui";
import { createCategoria, deleteCategoria, updateCategoria } from "@/lib/actions/categorias";
import Image from '@/components/SafeImage';
import { defaultImage } from '@/lib/constants';
import { ViewTransition } from "@/components/view-transition";

const fields = (data) => [
    {
        name: "imagenUrl",
        label: "Imagen de la categoría",
        component: "InputImage",
        width: 240,
        height: 240,
        className: "self-center"
    },
    {
        name: "nombre",
        label: "Nombre de la categoría",
        component: "InputText",
        required: true
    },
    {
        name: "descripcion",
        label: "Descripción",
        component: "InputText"
    },
    {
        name: "productos",
        label: "Productos",
        component: "InputGroup",
        multiple: true,
        options: data?.productosIdNombre?.map(({ id, nombre }) => ([nombre, id, data?.productos?.find(p => p.productoId == id)])) ?? []
    }
]

const FormCategoria = ({ data = {}, action, disabled }) => {

    const submit = () => {
        switch (action) {
            case createCategoria: return {
                color: "green",
                component: "Submit",
                labels: ["Crear categoría", "Creando categoría ..."],
            }

            case updateCategoria: return {
                color: "orange",
                component: "Submit",
                labels: ["Guardar cambios", "Guardando cambios ..."],
            }

            case deleteCategoria: return {
                color: "red",
                component: "Submit",
                labels: ["Eliminar categoría", "Eliminando categoría ..."]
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

export const CreateCategoria = ({ data = {} }) => (
    <Modal trigger={<CreateButton />} className="my-1">
        <h2 className="text-xl font-bold mb-4 text-green-400">Nueva categoría</h2>

        <FormCategoria data={data} action={createCategoria} />
    </Modal>
)

export const UpdateCategoria = ({ data = {} }) => (
    <Modal trigger={<UpdateButton />}>
        <h2 className="text-xl font-bold mb-4 text-orange-400">Editar categoría</h2>

        <FormCategoria data={data} action={updateCategoria} />
    </Modal>
)

export const DeleteCategoria = ({ data = {} }) => (
    <Modal trigger={<DeleteButton />}>
        <h2 className="text-xl font-bold mb-4 text-red-400">Eliminar categoría</h2>

        <FormCategoria data={data} action={deleteCategoria} disabled />
    </Modal>
)

export const ViewCategoria = ({ data = {} }) => (
    <Modal trigger={<ViewButton />}>
        <h2 className="text-xl font-bold mb-4 text-blue-400">Información de la categoría</h2>

        <FormCategoria data={data} action={async () => ({ type: "success" })} disabled />
    </Modal>
)

export const CardCategoria = ({ prefix, data, actions }) => (
    <div className="p-4 flex flex-col gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-600 rounded-md shadow-md shadow-current/20">

        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_auto] gap-2">
                <ViewTransition name={`categoria-imagen-${data.id}`}>
                    <Image src={data.imagenUrl || defaultImage} alt={data.nombre || 'categoria'} width={80} height={80} className="object-cover rounded-md shadow-sm" />
                </ViewTransition>

                <div>
                    <div className="font-semibold">{data.nombre}</div>

                    <div className="text-sm text-gray-500 dark:text-gray-300">{data.descripcion || "Sin descripción"}</div>

                    <div className="mt-2 xl:mt-0">{data._count?.productos ?? 0} productos</div>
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
    </div>
)

export const Card2Categoria = ({ prefix, data, actions }) => (

    <div className="p-4 xl:p-2 flex flex-col xl:items-center xl:flex xl:flex-row xl:justify-between bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-600 not-xl:rounded-md not-xl:shadow-md not-xl:shadow-current/20 xl:bg-inherit xl:dark:bg-inherit">

        <Prefetch href={prefix && `${prefix}/${data.id}`}>
            <div className="grid grid-cols-[80px_1fr] gap-2">
                <ViewTransition name={`categoria-imagen-${data.id}`}>
                    <Image src={data.imagenUrl || defaultImage} alt={data.nombre || 'categoria'} width={80} height={80} className="object-cover rounded-md shadow-sm xl:size-10" />
                </ViewTransition>

                <div className="flex flex-col gap-2 items-start xl:items-center xl:grid xl:grid-cols-[2fr_4fr_1fr] ">
                    <div className="font-semibold ">{data.nombre}</div>

                    <div className="text-sm text-gray-500 dark:text-gray-300">{data.descripcion || "Sin descripción"}</div>

                    <div className="text-center">{data._count?.productos ?? 0} productos</div>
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
