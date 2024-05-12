
function ImgCard(props) {
    const { item} = props;
    return (
        <>
            <div className='img_card'>
                <img src={item.logo_url} />
            </div>
        </>
    )
}
export default ImgCard;