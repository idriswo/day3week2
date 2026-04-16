import { useState } from "react"

import img1 from '../../assets/images/Frame 286.png'
import img2 from '../../assets/images/Frame 295.png'
import img3 from '../../assets/images/Frame 296.png'
import img4 from '../../assets/images/Frame 299.png'
import img5 from '../../assets/images/Frame 300.png'
import img6 from '../../assets/images/Frame 301.png'
import img7 from '../../assets/images/Frame 302.png'
import img8 from '../../assets/images/Frame 303.png'
import img9 from '../../assets/images/Frame 304.png'
import img10 from '../../assets/images/Frame 305.png'
import img11 from '../../assets/images/Frame 306.png'
import img12 from '../../assets/images/Frame 307.png'


export default function Mebel() {
    const [mebel, setMebel] = useState([
        {
            id: 1,
            img: `${img2}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 2,
            img: `${img2}`,
            name: 'High-Back Bench',
            price: '$19,99'
        },
        {
            id: 3,
            img: `${img3}`,
            name: 'High-Back Bench',
            price: '$29,99'
        },
        {
            id: 4,
            img: `${img2}`,
            name: 'High-Back Bench',
            price: '$39,99'
        },
        {
            id: 5,
            img: `${img2}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 6,
            img: `${img2}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 7,
            img: `${img2}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 8,
            img: `${img3}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 9,
            img: `${img3}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 10,
            img: `${img3}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 11,
            img: `${img3}`,
            name: 'High-Back Bench',
            price: '$9,99'
        },
        {
            id: 12,
            img: `${img3}`,
            name: 'High-Back Bench',
            price: '$9,99'
        }
    ])

    const deleteUser = (id) => {
        setMebel(mebel.filter((el) => el.id != id))
    }

    const [open, setOpen] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)


    const [img, setImg] = useState("")
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")

    const addUser = () => {
        const newMebel = {
            id: Date.now(),
            img: img,
            name: name,
            price: price
        }
        setMebel([...mebel, newMebel])
        setOpen(false)
    }


    const [imgEdit, setImgEdit] = useState("")
    const [nameEdit, setNameEdit] = useState("")
    const [priceEdit, setPriceEdit] = useState("")
    const [editId, setEditId] = useState(null)

    const openDialogEdit = (el) => {
        setEditId(el.id)
        setImgEdit(el.img)
        setNameEdit(el.name)
        setPriceEdit(el.price)
        setOpenEdit(true)
    }


    const updateMebel = () => {
        setMebel(mebel.map((item) =>
            item.id === editId
                ? {
                    ...item,
                    img: imgEdit,
                    name: nameEdit,
                    price: priceEdit
                }
                : item
        )
        )

        setOpenEdit(false)
        setEditId(null)

    }




    return (
        <>
            <div className="bg-[#E9DBDB] pb-[40px] max-w-[1560px] m-auto">
                <dialog open={openEdit} className="  ml-[550px]">
                    <div className=" flex flex-col gap-[20px] items-start p-[60px] shadow-2xl">
                        <h1 className="text-start text-[30px] font-bold">Edit</h1>
                        <input value={imgEdit} onChange={(e) => setImgEdit(e.target.value)} className="border-[2px] border-[gray] py-[10px] px-[20px] w-[300px] rounded-[10px]" type="text" name="" id="" placeholder="image" />
                        <input value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} className="border-[2px] border-[gray] py-[10px] px-[20px] w-[300px] rounded-[10px]" type="text" name="" id="" placeholder="name" />
                        <input value={priceEdit} onChange={(e) => setPriceEdit(e.target.value)} className="border-[2px] border-[gray] py-[10px] px-[20px] w-[300px] rounded-[10px]" type="text" name="" id="" placeholder="price" />
                        <div className="flex  ml-[130px] gap-[10px]">
                            <button onClick={() => setOpenEdit(false)} className="px-[20px] py-[8px] rounded-[10px] bg-[#008062] text-[white] font-bold">cancel</button>
                            <button onClick={updateMebel} className="px-[20px] py-[8px] rounded-[10px] bg-[#008062] text-[white] font-bold">edit</button>
                        </div>
                    </div>
                </dialog>



                <dialog open={open} className=" ml-[550px]">
                    <div className=" flex flex-col gap-[20px] items-start p-[60px] shadow-2xl">
                        <h1 className="text-start text-[30px] font-bold">Add new</h1>
                        <input value={img} onChange={(e) => setImg(e.target.value)} className="border-[2px] border-[gray] py-[10px] px-[20px] w-[300px] rounded-[10px]" type="text" name="" id="" placeholder="image" />
                        <input value={name} onChange={(e) => setName(e.target.value)} className="border-[2px] border-[gray] py-[10px] px-[20px] w-[300px] rounded-[10px]" type="text" name="" id="" placeholder="name" />
                        <input value={price} onChange={(e) => setPrice(e.target.value)} className="border-[2px] border-[gray] py-[10px] px-[20px] w-[300px] rounded-[10px]" type="text" name="" id="" placeholder="price" />
                        <div className="flex  ml-[130px] gap-[10px]">
                            <button onClick={() => setOpen(false)} className="px-[20px] py-[8px] rounded-[10px] bg-[#008062] text-[white] font-bold">cancel</button>
                            <button onClick={() => addUser()} className="px-[20px] py-[8px] rounded-[10px] bg-[#008062] text-[white] font-bold">save</button>
                        </div>
                    </div>
                </dialog>
                <div className="max-w-[1200px] m-auto pt-[40px]">
                    <button onClick={() => setOpen(true)} className="px-[30px] py-[12px] rounded-[10px] bg-[#008062] text-[white] font-bold">Add+</button>

                </div>


                <div className="flex justify-between items-center flex-wrap max-w-[1200px] m-auto h-[600px] overflow-y-scroll px-[50px]">
                    {mebel.map((mebel) => (
                        <div key={mebel.id} className="w-[310px] h-[278px] flex flex-col gap-[25px] my-[70px]">
                            <div>
                                <img className="w-[310px] h-[200px]" src={mebel.img} alt="" />
                            </div>
                            <div className="flex flex-col gap-[10px]">
                                <div className="text-center flex flex-col ">
                                    <h3 className="text-[22px] font-bold text-[gray]">{mebel.name}</h3>
                                    <p className="text-[20px] font-bold">{mebel.price}</p>
                                </div>
                                <div className="flex items-center justify-end gap-[10px]">
                                    <button onClick={() => deleteUser(mebel.id)} className="py-[7px] px-[15px] rounded-[10px] bg-[red] text-[white]">Delete</button>
                                    <button onClick={() => openDialogEdit(mebel)} className="py-[7px] px-[15px] rounded-[10px] bg-[orange] text-[white]">Edit</button>
                                </div>
                            </div>
                        </div>
                    ))}


                </div>


            </div>
        </>
    )
}