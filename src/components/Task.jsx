

export default function Task({desc,checked,onCheck, onDelete}) {
  return (
    <div className='task-item'>
        <div className="left">
             <input type="checkbox" name="" id="" checked={checked} onChange={onCheck}/><h4>{desc}</h4>
        </div>
       <div className="picto-poubelle" onClick={onDelete}></div>
    </div>
  )
}
